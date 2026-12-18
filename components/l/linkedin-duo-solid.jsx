import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hf33-dbat.css';
import '../../css/b/b7bvyhbnh.css';
import '../../css/b/bpkqkccnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hf33-dbat"/><path class="b7bvyhbnh"/><path class="bpkqkccnr"/>`,
		"fallback": "pikaicons:linkedin-duo-solid",
	});
}

export default Component;
