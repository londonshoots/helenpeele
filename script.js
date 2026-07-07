(function(){
    var script = {
 "start": "this.playAudioList([this.audio_209203AA_3C48_E3C0_41A4_E154309C9655]); this.init(); this.visibleComponentsIfPlayerFlagEnabled([this.IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A], 'gyroscopeAvailable'); this.syncPlaylists([this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist,this.mainPlayList]); var self = this; this.autotriggerAtStart(this.mainPlayList, function(){ self.Image_1964F8AB_3DB8_6E81_41AF_2BD4A7EF9067.trigger('click') }, true); if(!this.get('fullscreenAvailable')) { [this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0].forEach(function(component) { component.set('visible', false); }) }",
 "data": {
  "name": "Player468"
 },
 "children": [
  "this.MainViewer",
  "this.Container_EF8F8BD8_E386_8E03_41E3_4CF7CC1F4D8E",
  "this.Container_0DD1BF09_1744_0507_41B3_29434E440055",
  "this.Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
  "this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
  "this.Image_1964F8AB_3DB8_6E81_41AF_2BD4A7EF9067",
  "this.veilPopupPanorama",
  "this.zoomImagePopupPanorama",
  "this.closeButtonPopupPanorama"
 ],
 "height": "100%",
 "id": "rootPlayer",
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "overflow": "visible",
 "minHeight": 20,
 "paddingBottom": 0,
 "layout": "absolute",
 "propagateClick": true,
 "class": "Player",
 "backgroundPreloadEnabled": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "buttonToggleMute": "this.IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D",
 "definitions": [{
 "thumbnailUrl": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_t.jpg",
 "partial": false,
 "label": "3.Stairs Landing",
 "id": "panorama_375DE19F_3C48_1D78_417D_FFF2AB368155",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973",
   "backwardYaw": 46.78,
   "yaw": -133.02,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA",
   "backwardYaw": 140.74,
   "yaw": -60.24,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3",
   "backwardYaw": 19.8,
   "yaw": 138.13,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_296793AB_3CF8_1C66_41C3_58350CED715D",
  "this.overlay_2AB4887E_3CF9_ECDF_41BE_F72ED692BD67",
  "this.overlay_29693F9F_3CF8_2459_41B9_82B1BB998FE4"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_t.jpg",
 "partial": false,
 "label": "10.Ensuite Toilet",
 "id": "panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6",
   "backwardYaw": -46.77,
   "yaw": 137.37,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_242DF3B3_3CC7_FC43_4197_DF31DD1A50AC",
  "this.overlay_24A614D1_3CC9_E5C1_41C0_A8D927E6D9BD",
  "this.popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BF88E87_3C48_629E_417C_8CEAD3D4EDB0",
 "initialPosition": {
  "yaw": 46.98,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BF8BE87_3C48_629E_41C7_98520F7D2E6C",
 "class": "PanoramaCamera"
},
{
 "thumbnailUrl": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_t.jpg",
 "partial": false,
 "label": "7.Back Garden",
 "id": "panorama_375C3D82_3C48_253F_41CE_1ED177B60F49",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3",
   "backwardYaw": -36.22,
   "yaw": 148.43,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2A4C6BFB_3CD8_23D6_41B5_D30DF5CA6BDC"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "rotationY": 0,
 "rotationX": 0,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "id": "popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F",
 "popupMaxHeight": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "hfov": 7.09,
 "hideEasing": "cubic_out",
 "image": {
  "levels": [
   {
    "url": "media/popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F_0_2.jpg",
    "width": 1024,
    "height": 768,
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -19.82,
 "hideDuration": 500,
 "showDuration": 500,
 "yaw": -45.09
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E57E4AE_3DCB_E55A_41B6_A150DBF076A5",
 "initialPosition": {
  "yaw": 177.24,
  "class": "PanoramaCameraPosition",
  "pitch": -1.44
 },
 "id": "panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_camera",
 "class": "PanoramaCamera"
},
{
 "audio": {
  "mp3Url": "media/audio_209203AA_3C48_E3C0_41A4_E154309C9655.mp3",
  "oggUrl": "media/audio_209203AA_3C48_E3C0_41A4_E154309C9655.ogg",
  "class": "AudioResource"
 },
 "data": {
  "label": "Oliver Shanti-Water"
 },
 "id": "audio_209203AA_3C48_E3C0_41A4_E154309C9655",
 "autoplay": true,
 "class": "MediaAudio"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B03AD48_3C48_6792_41A0_9AAFA067B880",
 "initialPosition": {
  "yaw": -58.7,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B025D48_3C48_6792_41CD_7DB430DDCB54",
 "class": "PanoramaCamera"
},
{
 "buttonToggleHotspots": "this.IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96",
 "viewerArea": "this.MainViewer",
 "gyroscopeVerticalDraggingEnabled": true,
 "gyroscopeEnabled": true,
 "class": "PanoramaPlayer",
 "mouseControlMode": "drag_rotation",
 "id": "MainViewerPanoramaPlayer",
 "buttonToggleGyroscope": "this.IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A",
 "displayPlaybackBar": true,
 "buttonCardboardView": [
  "this.IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB",
  "this.IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270"
 ],
 "touchControlMode": "drag_acceleration"
},
{
 "thumbnailUrl": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_t.jpg",
 "partial": false,
 "label": "8.Stairs",
 "id": "panorama_37547F1A_3C48_254B_41C3_3E7B58260973",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6",
   "backwardYaw": -125.65,
   "yaw": 121.3,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155",
   "backwardYaw": -133.02,
   "yaw": 46.78,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2B9BB784_3CD8_2433_41C1_5211CFFFA6F8",
  "this.overlay_2BEBA6E9_3CD8_65F4_4180_97953BFEA190"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E5784AE_3DCB_E55A_4180_B1417D025080",
 "initialPosition": {
  "yaw": -145.33,
  "class": "PanoramaCameraPosition",
  "pitch": -1.7
 },
 "id": "panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_camera",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E57F4AE_3DCB_E55A_41B4_653E7BE0B499",
 "initialPosition": {
  "yaw": 149.1,
  "class": "PanoramaCameraPosition",
  "pitch": 2.58
 },
 "id": "panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_camera",
 "class": "PanoramaCamera"
},
{
 "id": "ImageResource_239F5393_3C48_7C74_41AA_4F28AA9F3FAE",
 "levels": [
  {
   "url": "media/popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F_0_0.jpg",
   "width": 4032,
   "height": 3024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F_0_1.jpg",
   "width": 2048,
   "height": 1536,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F_0_2.jpg",
   "width": 1024,
   "height": 768,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F_0_3.jpg",
   "width": 512,
   "height": 384,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "ImageResource"
},
{
 "thumbnailUrl": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_t.jpg",
 "partial": false,
 "label": "9.Bedroom",
 "id": "panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973",
   "backwardYaw": 121.3,
   "yaw": -125.65,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E",
   "backwardYaw": 137.37,
   "yaw": -46.77,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2BEC9F2E_3CD8_644A_41B0_4CE821B5BB7E",
  "this.overlay_249545D1_3CD8_27D9_4161_E47E65AA1F06",
  "this.overlay_2B69CABE_3CD8_2C46_41A0_4BC6935E2FFF",
  "this.popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30",
  "this.overlay_240BEDDC_3CD8_E7C4_41B4_64309B796A84",
  "this.popup_24DD401C_3CD8_1C44_41BE_9DB252253588",
  "this.overlay_2B5EEC85_3CC8_2443_417C_40693E6D6047",
  "this.popup_24151403_3CC8_2447_41A2_7034050323DC"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "rotationY": 0,
 "rotationX": 0,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "id": "popup_24151403_3CC8_2447_41A2_7034050323DC",
 "popupMaxHeight": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "hfov": 7.54,
 "hideEasing": "cubic_out",
 "image": {
  "levels": [
   {
    "url": "media/popup_24151403_3CC8_2447_41A2_7034050323DC_0_2.jpg",
    "width": 1024,
    "height": 768,
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 0.03,
 "hideDuration": 500,
 "showDuration": 500,
 "yaw": -47.36
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B2DED6A_3C48_6796_41BC_51DE5B2D5E5F",
 "initialPosition": {
  "yaw": -31.57,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B2D9D6A_3C48_6796_41CB_59DB35F37BCB",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B742D26_3C48_679E_41CD_CCFD1F2455B4",
 "initialPosition": {
  "yaw": -96.54,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B74DD26_3C48_679E_41BC_5645C1B081DA",
 "class": "PanoramaCamera"
},
{
 "duration": 3000,
 "easing": "linear",
 "id": "effect_18641AD7_3C48_22B6_41A5_563FB35D86C6",
 "class": "FadeOutEffect"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "id": "popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C",
 "popupMaxHeight": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "hfov": 5.64,
 "hideEasing": "cubic_out",
 "image": {
  "levels": [
   {
    "url": "media/popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C_0_2.jpg",
    "width": 768,
    "height": 1024,
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -8.26,
 "hideDuration": 500,
 "showDuration": 500,
 "yaw": -78
},
{
 "rotationY": 0,
 "rotationX": 0,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "id": "popup_24DD401C_3CD8_1C44_41BE_9DB252253588",
 "popupMaxHeight": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "hfov": 7.53,
 "hideEasing": "cubic_out",
 "image": {
  "levels": [
   {
    "url": "media/popup_24DD401C_3CD8_1C44_41BE_9DB252253588_0_2.jpg",
    "width": 1024,
    "height": 768,
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -2.2,
 "hideDuration": 500,
 "showDuration": 500,
 "yaw": 118.7
},
{
 "opacity": 0.4,
 "rollOverFontColor": "#FFFFFF",
 "selectedBackgroundColor": "#202020",
 "rollOverOpacity": 0.8,
 "label": "Media",
 "fontFamily": "Arial",
 "class": "Menu",
 "children": [
  {
   "label": "1.Entrance",
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "MenuItem"
  },
  {
   "label": "2.Sitting Room",
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "MenuItem"
  },
  {
   "label": "3.Stairs Landing",
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "MenuItem"
  },
  {
   "label": "4.Kitchen",
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "MenuItem"
  },
  {
   "label": "5.Hallway",
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "MenuItem"
  },
  {
   "label": "6.Ground Floor Wet Shower & Toilet",
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "MenuItem"
  },
  {
   "label": "7.Back Garden",
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "MenuItem"
  },
  {
   "label": "8.Stairs",
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "MenuItem"
  },
  {
   "label": "9.Bedroom",
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "MenuItem"
  },
  {
   "label": "10.Ensuite Toilet",
   "click": "this.mainPlayList.set('selectedIndex', 9)",
   "class": "MenuItem"
  }
 ],
 "rollOverBackgroundColor": "#000000",
 "selectedFontColor": "#FFFFFF",
 "fontColor": "#FFFFFF",
 "id": "Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "backgroundColor": "#404040"
},
{
 "id": "ImageResource_23872373_3C48_7CB4_41C8_ABB477A5450C",
 "levels": [
  {
   "url": "media/popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C_0_0.jpg",
   "width": 3024,
   "height": 4032,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C_0_1.jpg",
   "width": 1536,
   "height": 2048,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C_0_2.jpg",
   "width": 768,
   "height": 1024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C_0_3.jpg",
   "width": 384,
   "height": 512,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "ImageResource"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B7C0D16_3C48_67BE_41B9_8A44A3C0F73E",
 "initialPosition": {
  "yaw": 133.23,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B7C2D16_3C48_67BE_41C3_D4C852C9D4E1",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B0AED38_3C48_67F2_419F_9213ECB3D69D",
 "initialPosition": {
  "yaw": 119.76,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B0A9D38_3C48_67F2_41BA_DDB3647C9708",
 "class": "PanoramaCamera"
},
{
 "thumbnailUrl": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_t.jpg",
 "partial": false,
 "label": "6.Ground Floor Wet Shower & Toilet",
 "id": "panorama_375C231D_3C48_1D47_41B9_CCFAECF68156",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3",
   "backwardYaw": -147.01,
   "yaw": 62.01,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2BE3C9B9_3CC8_6C53_418A_36704E5357F6"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BC98D9A_3C48_66DC_41A3_5FDA47CA0ADC",
 "initialPosition": {
  "yaw": 129.81,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BC9BD9A_3C48_66B6_418B_828E993CE7FE",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B16CD58_3C48_67B2_41CA_3B4048380722",
 "initialPosition": {
  "yaw": -42.63,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B16FD58_3C48_67B2_41CD_D1AB94240C8A",
 "class": "PanoramaCamera"
},
{
 "duration": 3000,
 "easing": "linear",
 "id": "effect_18647AD7_3C48_22B6_41B0_45A8E5F85A17",
 "class": "FadeInEffect"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E57A4AE_3DCB_E55A_41B0_5FF919411F6B",
 "initialPosition": {
  "yaw": 99.81,
  "class": "PanoramaCameraPosition",
  "pitch": -36.94
 },
 "id": "panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_camera",
 "class": "PanoramaCamera"
},
{
 "id": "ImageResource_239B8388_3C48_7C54_41C5_503C3E3D5C8C",
 "levels": [
  {
   "url": "media/popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30_0_0.jpg",
   "width": 4032,
   "height": 3024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30_0_1.jpg",
   "width": 2048,
   "height": 1536,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30_0_2.jpg",
   "width": 1024,
   "height": 768,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30_0_3.jpg",
   "width": 512,
   "height": 384,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "ImageResource"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E57B4AE_3DCB_E55A_41C2_8A76B5098E3D",
 "initialPosition": {
  "yaw": -142.64,
  "class": "PanoramaCameraPosition",
  "pitch": 0.44
 },
 "id": "panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_camera",
 "class": "PanoramaCamera"
},
{
 "id": "ImageResource_239CC38F_3C48_7C6C_41AC_C93095DF992E",
 "levels": [
  {
   "url": "media/popup_24DD401C_3CD8_1C44_41BE_9DB252253588_0_0.jpg",
   "width": 4032,
   "height": 3024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24DD401C_3CD8_1C44_41BE_9DB252253588_0_1.jpg",
   "width": 2048,
   "height": 1536,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24DD401C_3CD8_1C44_41BE_9DB252253588_0_2.jpg",
   "width": 1024,
   "height": 768,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24DD401C_3CD8_1C44_41BE_9DB252253588_0_3.jpg",
   "width": 512,
   "height": 384,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "ImageResource"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E57C4AE_3DCB_E55A_41A9_B65C0A5989CA",
 "initialPosition": {
  "yaw": 102.12,
  "class": "PanoramaCameraPosition",
  "pitch": -11.74
 },
 "id": "panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_camera",
 "class": "PanoramaCamera"
},
{
 "thumbnailUrl": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_t.jpg",
 "partial": false,
 "label": "4.Kitchen",
 "id": "panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3",
   "backwardYaw": 83.46,
   "yaw": -87.87,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155",
   "backwardYaw": -60.24,
   "yaw": 140.74,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2AA9D257_3CF8_3C29_41C5_E3F074F24609",
  "this.overlay_295395DB_3CC8_E7D8_41CB_6DEEF850831F"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "thumbnailUrl": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_t.jpg",
 "partial": false,
 "label": "5.Hallway",
 "id": "panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_375C3D82_3C48_253F_41CE_1ED177B60F49",
   "backwardYaw": 148.43,
   "yaw": -36.22,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA",
   "backwardYaw": -87.87,
   "yaw": 83.46,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_375C231D_3C48_1D47_41B9_CCFAECF68156",
   "backwardYaw": 62.01,
   "yaw": -147.01,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2AEBC7BC_3CC8_245A_41BF_32987A7F7FF7",
  "this.overlay_2A1CAE45_3CC8_2435_41B3_51FC817CB368",
  "this.overlay_2A4920CD_3CC8_3C31_41CA_43E4E2E5CFE1"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "id": "ImageResource_239DC391_3C48_7C74_41CC_00D2078C4DE9",
 "levels": [
  {
   "url": "media/popup_24151403_3CC8_2447_41A2_7034050323DC_0_0.jpg",
   "width": 4032,
   "height": 3024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24151403_3CC8_2447_41A2_7034050323DC_0_1.jpg",
   "width": 2048,
   "height": 1536,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24151403_3CC8_2447_41A2_7034050323DC_0_2.jpg",
   "width": 1024,
   "height": 768,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_24151403_3CC8_2447_41A2_7034050323DC_0_3.jpg",
   "width": 512,
   "height": 384,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "ImageResource"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BE5BE52_3C48_65B6_41C1_DAB9FD580523",
 "initialPosition": {
  "yaw": 54.35,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BE5AE52_3C48_65B6_41C3_B400C1AE7E28",
 "class": "PanoramaCamera"
},
{
 "thumbnailUrl": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_t.jpg",
 "partial": false,
 "label": "2.Sitting Room",
 "id": "panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4",
   "backwardYaw": -50.19,
   "yaw": 130.69,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155",
   "backwardYaw": 138.13,
   "yaw": 19.8,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_28691DA9_3CCB_E414_41C5_84231DD620E0",
  "this.overlay_289EA276_3CC8_1CFA_41BE_C4CEB5FFF219",
  "this.popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C",
  "this.overlay_285471FE_3CF8_3FE2_4187_C72A9F1906FA"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E5454AC_3DCB_E55E_41BE_FACDA9B927FC",
 "initialPosition": {
  "yaw": -119.04,
  "class": "PanoramaCameraPosition",
  "pitch": -56.68
 },
 "id": "panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_camera",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B329D8A_3C48_6696_41BC_068C51CD870F",
 "initialPosition": {
  "yaw": -117.99,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B32BD8A_3C48_6696_41B1_A35EFB4B2423",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B94DF2B_3C48_6396_41B2_7ADF460B4CD9",
 "initialPosition": {
  "yaw": -133.22,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B94CF2B_3C48_6396_41AD_0E95DE9D5CAF",
 "class": "PanoramaCamera"
},
{
 "items": [
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "media": "this.panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4",
   "camera": "this.panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "media": "this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3",
   "camera": "this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "media": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155",
   "camera": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "media": "this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA",
   "camera": "this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "media": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3",
   "camera": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "media": "this.panorama_375C231D_3C48_1D47_41B9_CCFAECF68156",
   "camera": "this.panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "media": "this.panorama_375C3D82_3C48_253F_41CE_1ED177B60F49",
   "camera": "this.panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "media": "this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973",
   "camera": "this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "media": "this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6",
   "camera": "this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "end": "this.trigger('tourEnded')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 0)",
   "media": "this.panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E",
   "camera": "this.panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_camera",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B8C0EC1_3C48_6292_41B0_320DAF4918EB",
 "initialPosition": {
  "yaw": 32.99,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B8C2EBB_3C48_62F6_41C3_C6A5CFAD98AF",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B834EF5_3C48_6272_41C3_CFD740C1B36A",
 "initialPosition": {
  "yaw": -49.31,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B836EF5_3C48_6272_41CC_5FF43F25085E",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E5424AE_3DCB_E55A_41C2_1F50D285FF0C",
 "initialPosition": {
  "yaw": 132.24,
  "class": "PanoramaCameraPosition",
  "pitch": -3.27
 },
 "id": "panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_camera",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "displayMovements": [
  {
   "duration": 1000,
   "easing": "linear",
   "class": "TargetRotationalCameraDisplayMovement"
  },
  {
   "duration": 3000,
   "easing": "cubic_in_out",
   "targetPitch": -10.99,
   "targetStereographicFactor": 0,
   "class": "TargetRotationalCameraDisplayMovement"
  }
 ],
 "initialSequence": "this.sequence_1E26C489_3DCB_E559_41A0_EEC60378071F",
 "displayOriginPosition": {
  "hfov": 165,
  "yaw": -92.32,
  "stereographicFactor": 0.4,
  "pitch": -90,
  "class": "RotationalCameraDisplayPosition"
 },
 "initialPosition": {
  "yaw": -92.32,
  "class": "PanoramaCameraPosition",
  "pitch": -10.99
 },
 "id": "panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_camera",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BABDF60_3C48_6392_41CE_8C08181E25CA",
 "initialPosition": {
  "yaw": -39.26,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BABCF60_3C48_6392_41CB_F41EEE3C233E",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1E5404AE_3DCB_E55A_41B1_DB14260C3BFB",
 "initialPosition": {
  "yaw": 49.42,
  "class": "PanoramaCameraPosition",
  "pitch": -11.92
 },
 "id": "panorama_37547F1A_3C48_254B_41C3_3E7B58260973_camera",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BD01E1E_3C48_65AE_41C0_F97D0F4A7856",
 "initialPosition": {
  "yaw": 143.78,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BD00E1E_3C48_65AE_41C8_CFAB1904D065",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BDD6DEA_3C48_6696_41B7_C445F6865748",
 "initialPosition": {
  "yaw": -41.87,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BDD0DEA_3C48_6696_41CB_118E80B5FE8B",
 "class": "PanoramaCamera"
},
{
 "thumbnailUrl": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_t.jpg",
 "partial": false,
 "label": "1.Entrance",
 "id": "panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4",
 "hfovMin": "135%",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/f/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/f/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/u/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/u/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/r/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/r/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/b/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/b/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/d/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/d/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/l/0/{row}_{column}.jpg",
      "colCount": 5,
      "height": 2560,
      "width": 2560,
      "rowCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/l/1/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "rowCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "rowCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "cardboardMenu": "this.Menu_1B538CF8_3C48_6672_41BA_B2C90AFE0861",
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3",
   "backwardYaw": 130.69,
   "yaw": -50.19,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_2FCEB929_3CD8_2C10_41B2_9AA298D559EF"
 ],
 "pitch": 0,
 "class": "Panorama",
 "hfov": 360
},
{
 "items": [
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 0, 1)",
   "media": "this.panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4",
   "camera": "this.panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 1, 2)",
   "media": "this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3",
   "camera": "this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 2, 3)",
   "media": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155",
   "camera": "this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 3, 4)",
   "media": "this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA",
   "camera": "this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 4, 5)",
   "media": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3",
   "camera": "this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 5, 6)",
   "media": "this.panorama_375C231D_3C48_1D47_41B9_CCFAECF68156",
   "camera": "this.panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 6, 7)",
   "media": "this.panorama_375C3D82_3C48_253F_41CE_1ED177B60F49",
   "camera": "this.panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 7, 8)",
   "media": "this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973",
   "camera": "this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 8, 9)",
   "media": "this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6",
   "camera": "this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.setEndToItemIndex(this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist, 9, 0)",
   "media": "this.panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E",
   "camera": "this.panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_camera",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "class": "PlayList"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1BBCCF97_3C48_62BF_41C8_347C49FA4649",
 "initialPosition": {
  "yaw": -160.2,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1BBCFF97_3C48_62BF_41C9_3A4D5A800F30",
 "class": "PanoramaCamera"
},
{
 "automaticZoomSpeed": 10,
 "initialSequence": "this.sequence_1B216D7A_3C48_6676_41AD_9111C1836A72",
 "initialPosition": {
  "yaw": 92.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "id": "camera_1B213D7A_3C48_6676_419D_57144F822C06",
 "class": "PanoramaCamera"
},
{
 "rotationY": 0,
 "rotationX": 0,
 "popupMaxWidth": "95%",
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "id": "popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30",
 "popupMaxHeight": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "hfov": 7.53,
 "hideEasing": "cubic_out",
 "image": {
  "levels": [
   {
    "url": "media/popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30_0_2.jpg",
    "width": 1024,
    "height": 768,
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -1.98,
 "hideDuration": 500,
 "showDuration": 500,
 "yaw": 167.44
},
{
 "toolTipPaddingRight": 10,
 "toolTipBorderSize": 1,
 "id": "MainViewer",
 "left": 0,
 "toolTipPaddingTop": 7,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "toolTipPaddingLeft": 10,
 "width": "100%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "minHeight": 50,
 "paddingBottom": 0,
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "class": "ViewerArea",
 "paddingRight": 0,
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "minWidth": 100,
 "borderSize": 0,
 "progressBackgroundColorDirection": "vertical",
 "playbackBarHeadHeight": 15,
 "toolTipBorderColor": "#767676",
 "playbackBarBottom": 5,
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "displayTooltipInTouchScreens": true,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipOpacity": 0.5,
 "playbackBarHeight": 10,
 "height": "100%",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "toolTipFontSize": 13,
 "toolTipTextShadowColor": "#000000",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowBlurRadius": 3,
 "progressBarBorderSize": 6,
 "paddingLeft": 0,
 "toolTipPaddingBottom": 7,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "toolTipShadowColor": "#333333",
 "paddingTop": 0,
 "playbackBarBorderRadius": 0,
 "transitionDuration": 500,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 0,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "playbackBarBorderSize": 0,
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "toolTipFontFamily": "Georgia",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 55,
 "toolTipBackgroundColor": "#000000",
 "toolTipFontColor": "#FFFFFF",
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "shadow": false,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Main Viewer"
 }
},
{
 "data": {
  "name": "--SETTINGS"
 },
 "children": [
  "this.Container_EF8F8BD8_E386_8E02_41E5_FC5C5513733A",
  "this.Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE"
 ],
 "id": "Container_EF8F8BD8_E386_8E03_41E3_4CF7CC1F4D8E",
 "backgroundOpacity": 0,
 "width": 115.05,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "right": "0%",
 "overflow": "scroll",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "top": "0%",
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": 641,
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "absolute"
},
{
 "data": {
  "name": "--STICKER"
 },
 "children": [
  "this.Image_32384721_3C48_6560_41C9_CA1CAF581F0D"
 ],
 "id": "Container_0DD1BF09_1744_0507_41B3_29434E440055",
 "left": 30,
 "backgroundOpacity": 0,
 "width": 573,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "overflow": "visible",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "top": 15,
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": 133,
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "absolute"
},
{
 "data": {
  "name": "--MENU"
 },
 "children": [
  "this.Image_1B99DD00_16C4_0505_41B3_51F09727447A",
  "this.Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
  "this.IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270"
 ],
 "id": "Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48",
 "left": "0%",
 "backgroundOpacity": 0.64,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "right": "0%",
 "overflow": "visible",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundImageUrl": "skin/Container_1B9AAD00_16C4_0505_41B5_6F4AE0747E48.png",
 "bottom": 0,
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": 118,
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "absolute"
},
{
 "data": {
  "name": "--PANORAMA LIST"
 },
 "children": [
  "this.Container_39A197B1_0C06_62AF_419A_D15E4DDD2528"
 ],
 "id": "Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarWidth": 10,
 "right": "0%",
 "borderRadius": 0,
 "overflow": "scroll",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "top": "0%",
 "bottom": "0%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "backgroundColorDirection": "vertical",
 "creationPolicy": "inAdvance",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "visible": false,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "absolute"
},
{
 "maxHeight": 640,
 "id": "Image_1964F8AB_3DB8_6E81_41AF_2BD4A7EF9067",
 "left": "16.81%",
 "backgroundOpacity": 0,
 "scaleMode": "fit_inside",
 "borderRadius": 0,
 "right": "16.05%",
 "url": "skin/Image_1964F8AB_3DB8_6E81_41AF_2BD4A7EF9067.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": false,
 "class": "Image",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "top": "36.15%",
 "bottom": "23.26%",
 "borderSize": 0,
 "minWidth": 1,
 "click": "this.setComponentVisibility(this.Image_1964F8AB_3DB8_6E81_41AF_2BD4A7EF9067, true, 0, this.effect_18647AD7_3C48_22B6_41B0_45A8E5F85A17, 'showEffect', false); this.setComponentVisibility(this.Image_1964F8AB_3DB8_6E81_41AF_2BD4A7EF9067, false, 7000, this.effect_18641AD7_3C48_22B6_41A5_563FB35D86C6, 'hideEffect', false)",
 "horizontalAlign": "center",
 "shadow": false,
 "paddingLeft": 0,
 "visible": false,
 "data": {
  "name": "Image61247"
 },
 "paddingTop": 0,
 "maxWidth": 1872
},
{
 "id": "veilPopupPanorama",
 "left": 0,
 "backgroundOpacity": 0.55,
 "right": 0,
 "borderRadius": 0,
 "minHeight": 0,
 "paddingBottom": 0,
 "propagateClick": false,
 "class": "UIComponent",
 "paddingRight": 0,
 "top": 0,
 "bottom": 0,
 "backgroundColorRatios": [
  0
 ],
 "minWidth": 0,
 "borderSize": 0,
 "showEffect": {
  "easing": "cubic_in_out",
  "duration": 350,
  "class": "FadeInEffect"
 },
 "backgroundColorDirection": "vertical",
 "backgroundColor": [
  "#000000"
 ],
 "shadow": false,
 "paddingLeft": 0,
 "visible": false,
 "data": {
  "name": "UIComponent63192"
 },
 "paddingTop": 0
},
{
 "id": "zoomImagePopupPanorama",
 "left": 0,
 "backgroundOpacity": 1,
 "right": 0,
 "borderRadius": 0,
 "minHeight": 0,
 "paddingBottom": 0,
 "propagateClick": false,
 "class": "ZoomImage",
 "paddingRight": 0,
 "top": 0,
 "bottom": 0,
 "backgroundColorRatios": [],
 "minWidth": 0,
 "borderSize": 0,
 "backgroundColorDirection": "vertical",
 "backgroundColor": [],
 "shadow": false,
 "paddingLeft": 0,
 "visible": false,
 "data": {
  "name": "ZoomImage63193"
 },
 "paddingTop": 0,
 "scaleMode": "custom"
},
{
 "textDecoration": "none",
 "fontFamily": "Arial",
 "data": {
  "name": "CloseButton63194"
 },
 "id": "closeButtonPopupPanorama",
 "backgroundOpacity": 0.3,
 "pressedIconColor": "#888888",
 "shadowColor": "#000000",
 "iconLineWidth": 5,
 "right": 10,
 "borderRadius": 0,
 "iconColor": "#000000",
 "iconHeight": 20,
 "minHeight": 0,
 "paddingBottom": 5,
 "iconWidth": 20,
 "propagateClick": false,
 "class": "CloseButton",
 "verticalAlign": "middle",
 "paddingRight": 5,
 "layout": "horizontal",
 "top": 10,
 "borderColor": "#000000",
 "rollOverIconColor": "#666666",
 "backgroundColorRatios": [
  0,
  0.1,
  1
 ],
 "minWidth": 0,
 "borderSize": 0,
 "iconBeforeLabel": true,
 "mode": "push",
 "fontSize": "1.29vmin",
 "showEffect": {
  "easing": "cubic_in_out",
  "duration": 350,
  "class": "FadeInEffect"
 },
 "label": "",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "backgroundColor": [
  "#DDDDDD",
  "#EEEEEE",
  "#FFFFFF"
 ],
 "fontColor": "#FFFFFF",
 "shadow": false,
 "paddingLeft": 5,
 "visible": false,
 "horizontalAlign": "center",
 "fontStyle": "normal",
 "paddingTop": 5,
 "cursor": "hand",
 "shadowBlurRadius": 6,
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "maxHeight": 58,
 "id": "IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "toggle",
 "pressedIconURL": "skin/IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D_pressed.png",
 "iconURL": "skin/IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D.png",
 "height": 58,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 58,
 "data": {
  "name": "IconButton MUTE"
 }
},
{
 "maxHeight": 58,
 "id": "IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "toggle",
 "pressedIconURL": "skin/IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0_pressed.png",
 "iconURL": "skin/IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0.png",
 "height": 58,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 58,
 "data": {
  "name": "IconButton FULLSCREEN"
 }
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973, this.camera_1B94CF2B_3C48_6396_41AD_0E95DE9D5CAF); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.97,
   "yaw": -133.02,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_1_HS_0_0_0_map.gif",
      "width": 21,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 7.35,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F13336_3C48_7CBC_41A2_291583E658DB",
   "pitch": 7.35,
   "yaw": -133.02,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.97,
   "distance": 100
  }
 ],
 "id": "overlay_296793AB_3CF8_1C66_41C3_58350CED715D",
 "data": {
  "label": "Arrow 05a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA, this.camera_1BABCF60_3C48_6392_41CB_F41EEE3C233E); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 11.53,
   "yaw": -60.24,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_1_HS_1_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -34.1,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F15338_3C48_7CB4_41B4_234F9983BB8C",
   "pitch": -34.1,
   "yaw": -60.24,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.53,
   "distance": 100
  }
 ],
 "id": "overlay_2AB4887E_3CF9_ECDF_41BE_F72ED692BD67",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3, this.camera_1BBCFF97_3C48_62BF_41C9_3A4D5A800F30); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.15,
   "yaw": 138.13,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.61,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F1A338_3C48_7CB4_41C4_41E52B27BB0E",
   "pitch": -18.61,
   "yaw": 138.13,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.15,
   "distance": 100
  }
 ],
 "id": "overlay_29693F9F_3CF8_2459_41B9_82B1BB998FE4",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6, this.camera_1B7C2D16_3C48_67BE_41C3_D4C852C9D4E1); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.47,
   "yaw": 137.37,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -12.33,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F67346_3C48_7CDC_4178_8458E3E99619",
   "pitch": -12.33,
   "yaw": 137.37,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.47,
   "distance": 100
  }
 ],
 "id": "overlay_242DF3B3_3CC7_FC43_4197_DF31DD1A50AC",
 "data": {
  "label": "Circle Door 01"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_24CF9323_3CC8_7C41_41B8_D5E78EDFC12F, {'pressedIconColor':'#888888','paddingRight':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'borderSize':0,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconWidth':20,'iconHeight':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingBottom':5,'rollOverIconColor':'#666666','pressedIconHeight':20,'iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingTop':5,'paddingLeft':5,'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, this.ImageResource_239F5393_3C48_7C74_41AA_4F28AA9F3FAE, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 7.09,
   "yaw": -45.09,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.82,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "yaw": -45.09,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.09,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_1_HS_1_0.png",
      "width": 140,
      "height": 141,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.82
  }
 ],
 "id": "overlay_24A614D1_3CC9_E5C1_41C0_A8D927E6D9BD",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BF88E87_3C48_629E_417C_8CEAD3D4EDB0",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3, this.camera_1BD00E1E_3C48_65AE_41C8_CFAB1904D065); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.99,
   "yaw": 148.43,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -21.12,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F3D33C_3C48_7CAD_41C6_7647C810489B",
   "pitch": -21.12,
   "yaw": 148.43,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.99,
   "distance": 100
  }
 ],
 "id": "overlay_2A4C6BFB_3CD8_23D6_41B5_D30DF5CA6BDC",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E57E4AE_3DCB_E55A_41B6_A150DBF076A5",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B03AD48_3C48_6792_41A0_9AAFA067B880",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "maxHeight": 58,
 "id": "IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "toggle",
 "pressedIconURL": "skin/IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96_pressed.png",
 "iconURL": "skin/IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96.png",
 "height": 58,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 58,
 "data": {
  "name": "IconButton HS "
 }
},
{
 "maxHeight": 58,
 "id": "IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "toggle",
 "pressedIconURL": "skin/IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A_pressed.png",
 "iconURL": "skin/IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A.png",
 "height": 58,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 58,
 "data": {
  "name": "IconButton GYRO"
 }
},
{
 "maxHeight": 58,
 "id": "IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "rollOverIconURL": "skin/IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB_rollover.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "push",
 "iconURL": "skin/IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB.png",
 "height": 58,
 "shadow": false,
 "paddingLeft": 0,
 "visible": false,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 58,
 "data": {
  "name": "IconButton VR"
 }
},
{
 "maxHeight": 37,
 "id": "IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270",
 "backgroundOpacity": 0,
 "width": 100,
 "borderRadius": 0,
 "right": 30,
 "rollOverIconURL": "skin/IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270_rollover.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "bottom": 8,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "push",
 "pressedIconURL": "skin/IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270_pressed.png",
 "iconURL": "skin/IconButton_1B9ADD00_16C4_0505_41B4_B043CA1AA270.png",
 "height": 75,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 49,
 "data": {
  "name": "IconButton VR"
 }
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155, this.camera_1BF8BE87_3C48_629E_41C7_98520F7D2E6C); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.06,
   "yaw": 46.78,
   "image": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_1_HS_0_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -49.43,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F4233C_3C48_7CAD_41A6_03064CCB1FD0",
   "pitch": -49.43,
   "yaw": 46.78,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.06,
   "distance": 100
  }
 ],
 "id": "overlay_2B9BB784_3CD8_2433_41C1_5211CFFFA6F8",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6, this.camera_1BE5AE52_3C48_65B6_41C3_B400C1AE7E28); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.66,
   "yaw": 121.3,
   "image": {
    "levels": [
     {
      "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 6.01,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F4B33C_3C48_7CAD_41CE_2D622A54E79B",
   "pitch": 6.01,
   "yaw": 121.3,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.66,
   "distance": 100
  }
 ],
 "id": "overlay_2BEBA6E9_3CD8_65F4_4180_97953BFEA190",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E5784AE_3DCB_E55A_4180_B1417D025080",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E57F4AE_3DCB_E55A_41B4_653E7BE0B499",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_37547F1A_3C48_254B_41C3_3E7B58260973, this.camera_1B025D48_3C48_6792_41CD_7DB430DDCB54); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.43,
   "yaw": -125.65,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.33,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F4F33C_3C48_7CAF_41B9_676DE315F39A",
   "pitch": -13.33,
   "yaw": -125.65,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.43,
   "distance": 100
  }
 ],
 "id": "overlay_2BEC9F2E_3CD8_644A_41B0_4CE821B5BB7E",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E, this.camera_1B16FD58_3C48_67B2_41CD_D1AB94240C8A); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.44,
   "yaw": -46.77,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.08,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F5133F_3C48_7CAC_41C7_9B161A0ABD21",
   "pitch": -13.08,
   "yaw": -46.77,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.44,
   "distance": 100
  }
 ],
 "id": "overlay_249545D1_3CD8_27D9_4161_E47E65AA1F06",
 "data": {
  "label": "Circle Door 01"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_2B44890C_3CD8_2C4A_41B2_809EEFD7FF30, {'pressedIconColor':'#888888','paddingRight':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'borderSize':0,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconWidth':20,'iconHeight':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingBottom':5,'rollOverIconColor':'#666666','pressedIconHeight':20,'iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingTop':5,'paddingLeft':5,'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, this.ImageResource_239B8388_3C48_7C54_41C5_503C3E3D5C8C, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 7.53,
   "yaw": 167.44,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.98,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "yaw": 167.44,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.53,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_2_0.png",
      "width": 140,
      "height": 141,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.98
  }
 ],
 "id": "overlay_2B69CABE_3CD8_2C46_41A0_4BC6935E2FFF",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_24DD401C_3CD8_1C44_41BE_9DB252253588, {'pressedIconColor':'#888888','paddingRight':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'borderSize':0,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconWidth':20,'iconHeight':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingBottom':5,'rollOverIconColor':'#666666','pressedIconHeight':20,'iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingTop':5,'paddingLeft':5,'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, this.ImageResource_239CC38F_3C48_7C6C_41AC_C93095DF992E, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 7.53,
   "yaw": 118.7,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_3_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.2,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "yaw": 118.7,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.53,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_3_0.png",
      "width": 140,
      "height": 140,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.2
  }
 ],
 "id": "overlay_240BEDDC_3CD8_E7C4_41B4_64309B796A84",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_24151403_3CC8_2447_41A2_7034050323DC, {'pressedIconColor':'#888888','paddingRight':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'borderSize':0,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconWidth':20,'iconHeight':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingBottom':5,'rollOverIconColor':'#666666','pressedIconHeight':20,'iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingTop':5,'paddingLeft':5,'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, this.ImageResource_239DC391_3C48_7C74_41CC_00D2078C4DE9, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 7.54,
   "yaw": -47.36,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_4_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 0.03,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "yaw": -47.36,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.54,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_4_0.png",
      "width": 140,
      "height": 141,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 0.03
  }
 ],
 "id": "overlay_2B5EEC85_3CC8_2443_417C_40693E6D6047",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B2DED6A_3C48_6796_41BC_51DE5B2D5E5F",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B742D26_3C48_679E_41CD_CCFD1F2455B4",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B7C0D16_3C48_67BE_41B9_8A44A3C0F73E",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B0AED38_3C48_67F2_419F_9213ECB3D69D",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3, this.camera_1B8C2EBB_3C48_62F6_41C3_C6A5CFAD98AF); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.12,
   "yaw": 62.01,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.11,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F3B33C_3C48_7CAD_41CC_D6781935CB92",
   "pitch": -19.11,
   "yaw": 62.01,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.12,
   "distance": 100
  }
 ],
 "id": "overlay_2BE3C9B9_3CC8_6C53_418A_36704E5357F6",
 "data": {
  "label": "Circle Door 01"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BC98D9A_3C48_66DC_41A3_5FDA47CA0ADC",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B16CD58_3C48_67B2_41CA_3B4048380722",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E57A4AE_3DCB_E55A_41B0_5FF919411F6B",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E57B4AE_3DCB_E55A_41C2_8A76B5098E3D",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E57C4AE_3DCB_E55A_41A9_B65C0A5989CA",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155, this.camera_1B0A9D38_3C48_67F2_41BA_DDB3647C9708); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 11.29,
   "yaw": 140.74,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_1_HS_0_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -35.86,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F1C338_3C48_7CB4_41BB_D00654B13796",
   "pitch": -35.86,
   "yaw": 140.74,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.29,
   "distance": 100
  }
 ],
 "id": "overlay_2AA9D257_3CF8_3C29_41C5_E3F074F24609",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3, this.camera_1B74DD26_3C48_679E_41BC_5645C1B081DA); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.15,
   "yaw": -87.87,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_1_HS_1_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -48.92,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F2733A_3C48_7CB4_41C4_A7DF245278AC",
   "pitch": -48.92,
   "yaw": -87.87,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.15,
   "distance": 100
  }
 ],
 "id": "overlay_295395DB_3CC8_E7D8_41CB_6DEEF850831F",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA, this.camera_1B213D7A_3C48_6676_419D_57144F822C06); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.47,
   "yaw": 83.46,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_1_HS_0_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -47.17,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F2933A_3C48_7CB4_41CE_448A1712561A",
   "pitch": -47.17,
   "yaw": 83.46,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.47,
   "distance": 100
  }
 ],
 "id": "overlay_2AEBC7BC_3CC8_245A_41BF_32987A7F7FF7",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C3D82_3C48_253F_41CE_1ED177B60F49, this.camera_1B2D9D6A_3C48_6796_41CB_59DB35F37BCB); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 8.7,
   "yaw": -36.22,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -35.69,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F2E33A_3C48_7CB4_41A2_A28B44C3D630",
   "pitch": -35.69,
   "yaw": -36.22,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.7,
   "distance": 100
  }
 ],
 "id": "overlay_2A1CAE45_3CC8_2435_41B3_51FC817CB368",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375C231D_3C48_1D47_41B9_CCFAECF68156, this.camera_1B32BD8A_3C48_6696_41B1_A35EFB4B2423); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.44,
   "yaw": -147.01,
   "image": {
    "levels": [
     {
      "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.08,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F3033A_3C48_7CB4_41C8_97B911CAA0FA",
   "pitch": -13.08,
   "yaw": -147.01,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.44,
   "distance": 100
  }
 ],
 "id": "overlay_2A4920CD_3CC8_3C31_41CA_43E4E2E5CFE1",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BE5BE52_3C48_65B6_41C1_DAB9FD580523",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4, this.camera_1BC9BD9A_3C48_66B6_418B_828E993CE7FE); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 11.5,
   "yaw": 130.69,
   "image": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_1_HS_0_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -34.35,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F0132D_3C48_7CAC_41BE_B2572D79674E",
   "pitch": -34.35,
   "yaw": 130.69,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.5,
   "distance": 100
  }
 ],
 "id": "overlay_28691DA9_3CCB_E414_41C5_84231DD620E0",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_28DBEFFC_3CC8_23EF_419E_9C87B167F64C, {'pressedIconColor':'#888888','paddingRight':5,'rollOverBackgroundOpacity':0.3,'pressedBorderSize':0,'rollOverIconHeight':20,'backgroundOpacity':0.3,'borderSize':0,'rollOverBorderSize':0,'backgroundColorDirection':'vertical','pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconLineWidth':5,'iconWidth':20,'iconHeight':20,'rollOverBackgroundColorDirection':'vertical','pressedIconLineWidth':5,'pressedBackgroundColorDirection':'vertical','iconLineWidth':5,'paddingBottom':5,'rollOverIconColor':'#666666','pressedIconHeight':20,'iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingTop':5,'paddingLeft':5,'rollOverBorderColor':'#000000','rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBackgroundOpacity':0.3,'borderColor':'#000000','rollOverIconWidth':20,'backgroundColorRatios':[0,0.09803921568627451,1],'pressedIconWidth':20,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000'}, this.ImageResource_23872373_3C48_7CB4_41C8_ABB477A5450C, null, null, 10000, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 7.46,
   "yaw": -78,
   "image": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -8.26,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "yaw": -78,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.46,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_1_HS_1_0.png",
      "width": 140,
      "height": 141,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -8.26
  }
 ],
 "id": "overlay_289EA276_3CC8_1CFA_41BE_C4CEB5FFF219",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_375DE19F_3C48_1D78_417D_FFF2AB368155, this.camera_1BDD0DEA_3C48_6696_41CB_118E80B5FE8B); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.58,
   "yaw": 19.8,
   "image": {
    "levels": [
     {
      "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -9.06,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23F0832F_3C48_7CAC_41C9_F0BE24582731",
   "pitch": -9.06,
   "yaw": 19.8,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.58,
   "distance": 100
  }
 ],
 "id": "overlay_285471FE_3CF8_3FE2_4187_C72A9F1906FA",
 "data": {
  "label": "Circle Door 02"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E5454AC_3DCB_E55E_41BE_FACDA9B927FC",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B329D8A_3C48_6696_41BC_068C51CD870F",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B94DF2B_3C48_6396_41B2_7ADF460B4CD9",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B8C0EC1_3C48_6292_41B0_320DAF4918EB",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B834EF5_3C48_6272_41C3_CFD740C1B36A",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E5424AE_3DCB_E55A_41C2_1F50D285FF0C",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E26C489_3DCB_E559_41A0_EEC60378071F",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BABDF60_3C48_6392_41CE_8C08181E25CA",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1E5404AE_3DCB_E55A_41B1_DB14260C3BFB",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BD01E1E_3C48_65AE_41C0_F97D0F4A7856",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BDD6DEA_3C48_6696_41B7_C445F6865748",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "enabledInCardboard": true,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3, this.camera_1B836EF5_3C48_6272_41CC_5FF43F25085E); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 12.32,
   "yaw": -50.19,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_1_HS_0_0_0_map.gif",
      "width": 27,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -27.82,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_23FE5328_3C48_7C54_41B1_B04DE0AF0FFA",
   "pitch": -27.82,
   "yaw": -50.19,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 12.32,
   "distance": 100
  }
 ],
 "id": "overlay_2FCEB929_3CD8_2C10_41B2_9AA298D559EF",
 "data": {
  "label": "Arrow 07a"
 },
 "class": "HotspotPanoramaOverlay",
 "rollOverDisplay": false
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1BBCCF97_3C48_62BF_41C8_347C49FA4649",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "movements": [
  {
   "easing": "cubic_in",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "linear",
   "yawDelta": 323,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  },
  {
   "easing": "cubic_out",
   "yawDelta": 18.5,
   "yawSpeed": 7.96,
   "class": "DistancePanoramaCameraMovement"
  }
 ],
 "id": "sequence_1B216D7A_3C48_6676_41AD_9111C1836A72",
 "restartMovementOnUserInteraction": false,
 "class": "PanoramaCameraSequence"
},
{
 "data": {
  "name": "button menu sup"
 },
 "children": [
  "this.IconButton_EF8F8BD8_E386_8E02_41D6_310FF1964329"
 ],
 "id": "Container_EF8F8BD8_E386_8E02_41E5_FC5C5513733A",
 "backgroundOpacity": 0,
 "width": 110,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "right": "0%",
 "overflow": "visible",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "top": "0%",
 "minWidth": 1,
 "scrollBarColor": "#000000",
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "scrollBarMargin": 2,
 "height": 110,
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "horizontal"
},
{
 "data": {
  "name": "-button set"
 },
 "children": [
  "this.IconButton_EF7806FA_E38F_8606_41E5_5C4557EBCACB",
  "this.IconButton_EE9FBAB2_E389_8E06_41D7_903ABEDD153A",
  "this.IconButton_EED073D3_E38A_9E06_41E1_6CCC9722545D",
  "this.IconButton_EEEB3760_E38B_8603_41D6_FE6B11A3DA96",
  "this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0"
 ],
 "id": "Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE",
 "backgroundOpacity": 0,
 "width": "91.304%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "right": "0%",
 "overflow": "scroll",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "gap": 3,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "visible": false,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "height": "85.959%",
 "layout": "vertical"
},
{
 "maxHeight": 774,
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "height": "55.639%",
 "id": "Image_32384721_3C48_6560_41C9_CA1CAF581F0D",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "31.239%",
 "scaleMode": "fill",
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "toolTipFontStyle": "normal",
 "toolTipShadowOpacity": 1,
 "url": "skin/Image_32384721_3C48_6560_41C9_CA1CAF581F0D.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipBorderRadius": 3,
 "class": "Image",
 "toolTipFontFamily": "Arial",
 "verticalAlign": "top",
 "paddingRight": 0,
 "top": "0%",
 "toolTipShadowSpread": 0,
 "borderSize": 0,
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "toolTipOpacity": 1,
 "toolTipFontSize": 12,
 "toolTipBackgroundColor": "#F6F6F6",
 "toolTipFontColor": "#606060",
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipTextShadowColor": "#000000",
 "horizontalAlign": "left",
 "shadow": false,
 "toolTipShadowVerticalLength": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "toolTipFontWeight": "normal",
 "paddingLeft": 0,
 "data": {
  "name": "Image2900"
 },
 "toolTipShadowColor": "#333333",
 "paddingTop": 0,
 "toolTip": "Copyright. All rights reserved Londonshoot.com",
 "maxWidth": 1549
},
{
 "maxHeight": 2,
 "id": "Image_1B99DD00_16C4_0505_41B3_51F09727447A",
 "left": "0%",
 "backgroundOpacity": 0,
 "scaleMode": "fit_outside",
 "borderRadius": 0,
 "right": "0%",
 "url": "skin/Image_1B99DD00_16C4_0505_41B3_51F09727447A.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Image",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": 53,
 "minWidth": 1,
 "borderSize": 0,
 "height": 2,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "maxWidth": 3000,
 "data": {
  "name": "white line"
 }
},
{
 "data": {
  "name": "-button set container"
 },
 "children": [
  "this.Button_1B999D00_16C4_0505_41AB_D0C2E7857448"
 ],
 "id": "Container_1B99BD00_16C4_0505_41A4_A3C2452B0288",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 1199,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "overflow": "scroll",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "Container",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "0%",
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "gap": 3,
 "scrollBarMargin": 2,
 "height": 51,
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 30,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "horizontal"
},
{
 "data": {
  "name": "Global"
 },
 "children": [
  "this.Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
  "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0"
 ],
 "scrollBarOpacity": 0.5,
 "id": "Container_39A197B1_0C06_62AF_419A_D15E4DDD2528",
 "left": "15%",
 "backgroundOpacity": 1,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "right": "15%",
 "overflow": "visible",
 "minHeight": 1,
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "propagateClick": false,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "top": "7%",
 "bottom": "7%",
 "backgroundColorRatios": [
  0,
  1
 ],
 "minWidth": 1,
 "borderSize": 0,
 "shadowHorizontalLength": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "shadowVerticalLength": 0,
 "shadow": true,
 "contentOpaque": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "layout": "vertical",
 "shadowSpread": 1
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_1_HS_0_0.png",
   "width": 480,
   "height": 540,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F13336_3C48_7CBC_41A2_291583E658DB",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_1_HS_1_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F15338_3C48_7CB4_41B4_234F9983BB8C",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375DE19F_3C48_1D78_417D_FFF2AB368155_1_HS_2_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F1A338_3C48_7CB4_41C4_41E52B27BB0E",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3755B13A_3C48_7D57_41AA_CE54B1E89D6E_1_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F67346_3C48_7CDC_4178_8458E3E99619",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C3D82_3C48_253F_41CE_1ED177B60F49_1_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F3D33C_3C48_7CAD_41C6_7647C810489B",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_1_HS_0_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F4233C_3C48_7CAD_41A6_03064CCB1FD0",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_37547F1A_3C48_254B_41C3_3E7B58260973_1_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F4B33C_3C48_7CAD_41CE_2D622A54E79B",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F4F33C_3C48_7CAF_41B9_676DE315F39A",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3754333A_3C48_1D4A_41B1_7783D3D5D7F6_1_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F5133F_3C48_7CAC_41C7_9B161A0ABD21",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C231D_3C48_1D47_41B9_CCFAECF68156_1_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F3B33C_3C48_7CAD_41CC_D6781935CB92",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_1_HS_0_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F1C338_3C48_7CB4_41BB_D00654B13796",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C06BB_3C48_6744_41C7_FA16047F7BCA_1_HS_1_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F2733A_3C48_7CB4_41C4_A7DF245278AC",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_1_HS_0_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F2933A_3C48_7CB4_41CE_448A1712561A",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_1_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F2E33A_3C48_7CB4_41A2_A28B44C3D630",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_375C3B2E_3C48_ED41_41B5_7A85BF4B4DA3_1_HS_2_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F3033A_3C48_7CB4_41C8_97B911CAA0FA",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_1_HS_0_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F0132D_3C48_7CAC_41BE_B2572D79674E",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_37531EF1_3C48_24CE_419B_1C397EE6D8F3_1_HS_2_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23F0832F_3C48_7CAC_41C9_F0BE24582731",
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3795623B_3C48_FFA8_41C0_6D37BB1F7AA4_1_HS_0_0.png",
   "width": 1040,
   "height": 900,
   "class": "ImageResourceLevel"
  }
 ],
 "frameDuration": 41,
 "id": "AnimatedImageResource_23FE5328_3C48_7C54_41B1_B04DE0AF0FFA",
 "class": "AnimatedImageResource"
},
{
 "maxHeight": 60,
 "id": "IconButton_EF8F8BD8_E386_8E02_41D6_310FF1964329",
 "backgroundOpacity": 0,
 "width": 60,
 "borderRadius": 0,
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": true,
 "class": "IconButton",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "transparencyActive": true,
 "minWidth": 1,
 "borderSize": 0,
 "mode": "toggle",
 "click": "if(!this.Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE.get('visible')){ this.setComponentVisibility(this.Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE, true, 0, null, null, false) } else { this.setComponentVisibility(this.Container_EF8F8BD8_E386_8E02_41E5_90850B5F0BBE, false, 0, null, null, false) }",
 "pressedIconURL": "skin/IconButton_EF8F8BD8_E386_8E02_41D6_310FF1964329_pressed.png",
 "iconURL": "skin/IconButton_EF8F8BD8_E386_8E02_41D6_310FF1964329.png",
 "height": 60,
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 60,
 "data": {
  "name": "image button menu"
 }
},
{
 "textDecoration": "none",
 "fontFamily": "Montserrat",
 "shadowBlurRadius": 15,
 "data": {
  "name": "Button panorama list"
 },
 "id": "Button_1B999D00_16C4_0505_41AB_D0C2E7857448",
 "backgroundOpacity": 0,
 "width": 130,
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "borderRadius": 0,
 "rollOverBackgroundOpacity": 0.8,
 "iconHeight": 32,
 "minHeight": 1,
 "paddingBottom": 0,
 "layout": "horizontal",
 "iconWidth": 32,
 "propagateClick": true,
 "class": "Button",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "pressedBackgroundOpacity": 1,
 "borderColor": "#000000",
 "backgroundColorRatios": [
  0,
  1
 ],
 "minWidth": 1,
 "borderSize": 0,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "mode": "push",
 "rollOverBackgroundColor": [
  "#04A3E1"
 ],
 "fontSize": 12,
 "label": "PANORAMA LIST",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, true, 0, null, null, false)",
 "height": 40,
 "fontColor": "#FFFFFF",
 "shadow": false,
 "paddingLeft": 0,
 "horizontalAlign": "center",
 "fontStyle": "normal",
 "paddingTop": 0,
 "cursor": "hand",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "fontWeight": "bold",
 "shadowSpread": 1
},
{
 "data": {
  "name": "header"
 },
 "children": [
  "this.HTMLText_3918BF37_0C06_E393_41A1_17CF0ADBAB12",
  "this.IconButton_38922473_0C06_2593_4199_C585853A1AB3"
 ],
 "id": "Container_3A67552A_0C3A_67BD_4195_ECE46CCB34EA",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "overflow": "scroll",
 "minHeight": 1,
 "paddingBottom": 0,
 "propagateClick": false,
 "class": "Container",
 "verticalAlign": "top",
 "paddingRight": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "height": 140,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "minWidth": 1,
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "shadow": false,
 "contentOpaque": false,
 "paddingLeft": 0,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scrollBarOpacity": 0.5,
 "layout": "absolute"
},
{
 "id": "ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0",
 "itemLabelFontColor": "#666666",
 "width": "100%",
 "scrollBarWidth": 10,
 "selectedItemLabelFontWeight": "bold",
 "borderRadius": 5,
 "itemLabelGap": 7,
 "playList": "this.ThumbnailList_034EDD7A_0D3B_3991_41A5_D706671923C0_playlist",
 "itemBackgroundColorDirection": "vertical",
 "minHeight": 1,
 "paddingBottom": 70,
 "rollOverItemThumbnailShadowBlurRadius": 0,
 "class": "ThumbnailGrid",
 "verticalAlign": "middle",
 "paddingRight": 70,
 "itemPaddingBottom": 3,
 "backgroundColorRatios": [
  0
 ],
 "itemThumbnailHeight": 125,
 "borderSize": 0,
 "itemLabelFontStyle": "normal",
 "selectedItemLabelFontColor": "#04A3E1",
 "minWidth": 1,
 "scrollBarColor": "#04A3E1",
 "scrollBarVisible": "rollOver",
 "itemLabelHorizontalAlign": "center",
 "itemMode": "normal",
 "itemOpacity": 1,
 "rollOverItemThumbnailShadowColor": "#04A3E1",
 "gap": 26,
 "backgroundColor": [
  "#000000"
 ],
 "itemLabelFontFamily": "Montserrat",
 "scrollBarOpacity": 0.5,
 "itemMaxHeight": 1000,
 "itemThumbnailWidth": 220,
 "paddingLeft": 70,
 "itemBorderRadius": 0,
 "paddingTop": 10,
 "selectedItemThumbnailShadowBlurRadius": 16,
 "itemMaxWidth": 1000,
 "selectedItemThumbnailShadowVerticalLength": 0,
 "itemPaddingLeft": 3,
 "itemLabelPosition": "bottom",
 "itemHorizontalAlign": "center",
 "selectedItemThumbnailShadowHorizontalLength": 0,
 "itemThumbnailShadow": false,
 "backgroundOpacity": 0.05,
 "selectedItemThumbnailShadow": true,
 "rollOverItemLabelFontColor": "#04A3E1",
 "itemBackgroundOpacity": 0,
 "itemThumbnailBorderRadius": 0,
 "height": "100%",
 "rollOverItemThumbnailShadowVerticalLength": 0,
 "itemPaddingTop": 3,
 "itemBackgroundColor": [],
 "propagateClick": false,
 "itemWidth": 220,
 "itemBackgroundColorRatios": [],
 "itemThumbnailOpacity": 1,
 "itemMinHeight": 50,
 "itemPaddingRight": 3,
 "backgroundColorDirection": "vertical",
 "itemLabelFontWeight": "normal",
 "itemLabelTextDecoration": "none",
 "scrollBarMargin": 2,
 "horizontalAlign": "center",
 "shadow": false,
 "rollOverItemThumbnailShadow": true,
 "itemHeight": 156,
 "itemVerticalAlign": "top",
 "itemLabelFontSize": 14,
 "data": {
  "name": "ThumbnailList"
 },
 "itemMinWidth": 50,
 "itemThumbnailScaleMode": "fit_outside",
 "rollOverItemThumbnailShadowHorizontalLength": 8
},
{
 "id": "HTMLText_3918BF37_0C06_E393_41A1_17CF0ADBAB12",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "77.115%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "minHeight": 100,
 "paddingBottom": 0,
 "propagateClick": false,
 "class": "HTMLText",
 "paddingRight": 0,
 "top": "0%",
 "scrollBarColor": "#000000",
 "minWidth": 1,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "shadow": false,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:5.18vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:5.18vh;font-family:'Bebas Neue Bold';\">Panorama list:</SPAN></SPAN></DIV></div>",
 "paddingLeft": 80,
 "data": {
  "name": "HTMLText54192"
 },
 "paddingTop": 0,
 "height": "100%"
},
{
 "maxHeight": 60,
 "height": "36.14%",
 "id": "IconButton_38922473_0C06_2593_4199_C585853A1AB3",
 "backgroundOpacity": 0,
 "width": "100%",
 "borderRadius": 0,
 "right": 20,
 "rollOverIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_rollover.jpg",
 "minHeight": 50,
 "paddingBottom": 0,
 "propagateClick": false,
 "class": "IconButton",
 "verticalAlign": "top",
 "paddingRight": 0,
 "top": 20,
 "borderSize": 0,
 "transparencyActive": false,
 "mode": "push",
 "minWidth": 50,
 "click": "this.setComponentVisibility(this.Container_39DE87B1_0C06_62AF_417B_8CB0FB5C9D15, false, 0, null, null, false)",
 "pressedIconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3_pressed.jpg",
 "iconURL": "skin/IconButton_38922473_0C06_2593_4199_C585853A1AB3.jpg",
 "horizontalAlign": "right",
 "shadow": false,
 "paddingLeft": 0,
 "data": {
  "name": "IconButton X"
 },
 "paddingTop": 0,
 "cursor": "hand",
 "maxWidth": 60
}],
 "minWidth": 20,
 "borderSize": 0,
 "desktopMipmappingEnabled": false,
 "mobileMipmappingEnabled": false,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "vrPolyfillScale": 0.6,
 "gap": 10,
 "scrollBarMargin": 2,
 "mouseWheelEnabled": true,
 "buttonToggleFullscreen": "this.IconButton_EEFF957A_E389_9A06_41E1_2AD21904F8C0",
 "shadow": false,
 "contentOpaque": false,
 "defaultVRPointer": "laser",
 "paddingLeft": 0,
 "horizontalAlign": "left",
 "paddingTop": 0,
 "scripts": {
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "existsKey": function(key){  return key in window; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "unregisterKey": function(key){  delete window[key]; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "getKey": function(key){  return window[key]; },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "registerKey": function(key, value){  window[key] = value; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; }
 },
 "scrollBarOpacity": 0.5,
 "downloadEnabled": false
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
