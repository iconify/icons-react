import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xl52o9bpj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xl52o9bpj"/>`,
		"fallback": "pullo:user-magnifying-glass-light",
	});
}

export default Component;
