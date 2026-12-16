import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/shxcyxq2d.css';
import '../../css/u/uo7g28p5i.css';
import '../../css/m/m1dln3q5o.css';
import '../../css/f/f-084pbdr.css';
import '../../css/g/gn2k54b8j.css';
import '../../css/h/hh72ucvvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="shxcyxq2d wm-k"/><path class="uo7g28p5i wm-k"/><path class="m1dln3q5o wm-k"/><path class="f-084pbdr wm-k"/><path class="gn2k54b8j wm-shine"/><path class="hh72ucvvf wm-a"/></g>`,
		"fallback": "withicons-anime:shoe",
	});
}

export default Component;
