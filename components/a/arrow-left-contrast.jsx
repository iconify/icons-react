import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nufl4yb2f.css';
import '../../css/z/z7zy-h89y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nufl4yb2f"/><path class="z7zy-h89y"/>`,
		"fallback": "pikaicons:arrow-left-contrast",
	});
}

export default Component;
