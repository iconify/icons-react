import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dx05m2bip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dx05m2bip"/>`,
		"fallback": "kineticons:git-lfs-logo",
	});
}

export default Component;
