import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/arnoq7xax.css';
import '../../css/g/gtk-wt9hq.css';
import '../../css/y/yuqk9v7ip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="arnoq7xax"/><path class="gtk-wt9hq"/><path class="yuqk9v7ip"/></g>`,
		"fallback": "fmicon:tag-user-twotone",
	});
}

export default Component;
