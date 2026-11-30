import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/i/ivr-l3qlq.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/k/kj59tk9ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="ivr-l3qlq"/><path class="x9ahn40kq"/><path class="kj59tk9ud"/></g>`,
		"fallback": "kineticons:circle-more-duotone",
	});
}

export default Component;
