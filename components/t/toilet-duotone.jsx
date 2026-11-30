import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/obf1k9njj.css';
import '../../css/p/ppd-ypb8q.css';
import '../../css/o/odnjp3bok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="obf1k9njj"/><path class="ppd-ypb8q"/><path class="odnjp3bok"/></g>`,
		"fallback": "kineticons:toilet-duotone",
	});
}

export default Component;
