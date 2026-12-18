import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/m/mr7nrsbyi.css';
import '../../css/u/uz8dwnbpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="mr7nrsbyi"/><path class="uz8dwnbpf"/></g>`,
		"fallback": "biskit:heart-circle",
	});
}

export default Component;
