import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/abj86wbbk.css';
import '../../css/e/ejgz24jqu.css';
import '../../css/h/hmal_6bcw.css';
import '../../css/g/gmipzrb5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="abj86wbbk"/><path class="ejgz24jqu"/><path class="hmal_6bcw"/><path class="gmipzrb5x"/></g>`,
		"fallback": "iconaut:briefcase-off",
	});
}

export default Component;
