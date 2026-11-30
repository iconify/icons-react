import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/z-3d9bs2r.css';
import '../../css/g/gnceazu4v.css';
import '../../css/h/h5lg-vgbo.css';
import '../../css/o/or8mpdejj.css';
import '../../css/e/e5ppbsx8m.css';
import '../../css/p/pswc8kb4b.css';
import '../../css/f/fnbjyj8vu.css';
import '../../css/n/nugq01b5i.css';
import '../../css/j/j2a4xcybs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDLuqGdjR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="z-3d9bs2r"/><path class="gnceazu4v"/></mask><mask id="SVGUaVXhdmS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="h5lg-vgbo"/><path class="or8mpdejj"/></mask><g mask="url(#SVGDLuqGdjR)"><path class="e5ppbsx8m"/><path class="pswc8kb4b"/><path class="fnbjyj8vu"/><path class="nugq01b5i"/></g><g mask="url(#SVGUaVXhdmS)"><path class="j2a4xcybs"/></g></g>`,
		"fallback": "kineticons:guitar-filled",
	});
}

export default Component;
