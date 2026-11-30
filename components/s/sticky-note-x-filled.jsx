import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j8u59ubth.css';
import '../../css/g/gwijf2b8v.css';
import '../../css/h/hhies5bzr.css';
import '../../css/d/de9oyjbod.css';
import '../../css/o/oswzfrtbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGVo50qeXX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j8u59ubth"/></mask><g mask="url(#SVGVo50qeXX)"><path class="gwijf2b8v"/></g><path class="hhies5bzr"/><path class="de9oyjbod"/><path class="oswzfrtbd"/></g>`,
		"fallback": "kineticons:sticky-note-x-filled",
	});
}

export default Component;
