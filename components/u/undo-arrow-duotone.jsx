import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m4i7gdlws.css';
import '../../css/k/kj-aqilaz.css';
import '../../css/y/ytn63gonz.css';
import '../../css/z/z6fmb5bmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m4i7gdlws"/><path class="kj-aqilaz"/><path class="ytn63gonz"/><path class="z6fmb5bmm"/></g>`,
		"fallback": "kineticons:undo-arrow-duotone",
	});
}

export default Component;
