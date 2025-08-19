import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { GroupService } from '../services/group.service';
import { GroupDTO } from '../dtos/group.dto';
import { Param } from '@nestjs/common';

@Controller('/groups')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post()
  async createGroup(@Body() group: GroupDTO) {
    return await this.groupService.createGroup(group);
  }

  @Get()
  async getGroups() {
    return await this.groupService.getGroups();
  }

  @Get(':id')
  async getGroup(@Param('id') id: string) {
    return await this.groupService.getGroup(id);
  }

  @Put(':id')
  async updateGroup(@Param('id') id: string, @Body() group: GroupDTO) {
    return await this.groupService.updateGroup(id, group);
  }

  @Delete(':id')
  async deleteGroup(@Param('id') id: string) {
    return await this.groupService.deleteGroup(id);
  }
}
