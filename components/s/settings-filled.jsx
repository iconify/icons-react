import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tc2clpbyf.css';
import '../../css/x/xubsr4bwj.css';
import '../../css/p/py_jzccei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGhPzDUdfE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tc2clpbyf"/></mask><g mask="url(#SVGhPzDUdfE)"><path class="xubsr4bwj"/><path class="py_jzccei"/></g></g>`,
		"fallback": "kineticons:settings-filled",
	});
}

export default Component;
