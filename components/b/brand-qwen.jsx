import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h97st8bpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h97st8bpf"/>`,
		"fallback": "tabler:brand-qwen",
	});
}

export default Component;
