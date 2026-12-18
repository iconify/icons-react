import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xjwwpwbdu.css';
import '../../css/f/fwxaodbab.css';
import '../../css/a/a6ww7hu6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xjwwpwbdu"/><path class="fwxaodbab"/><path class="a6ww7hu6w"/></g>`,
		"fallback": "biskit:share",
	});
}

export default Component;
