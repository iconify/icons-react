import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hi9m0bbce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hi9m0bbce"/>`,
		"fallback": "qingicon:ssl-certificate",
	});
}

export default Component;
