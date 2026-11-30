import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hg7jl8bhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hg7jl8bhx"/>`,
		"fallback": "kineticons:atlassian-logo-filled",
	});
}

export default Component;
