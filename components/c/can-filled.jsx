import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rid9-1b3n.css';
import '../../css/p/p7ejuqsju.css';
import '../../css/e/e96rkmbdh.css';
import '../../css/y/yien9zxxl.css';
import '../../css/p/p645q68my.css';
import '../../css/a/avl7mkssj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDiILoduz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rid9-1b3n"/></mask><g mask="url(#SVGDiILoduz)"><path class="p7ejuqsju"/><path class="e96rkmbdh"/><path class="yien9zxxl"/><path class="p645q68my"/></g><path class="avl7mkssj"/></g>`,
		"fallback": "kineticons:can-filled",
	});
}

export default Component;
