import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ttdud0bxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ttdud0bxg"/>`,
		"fallback": "qingicon:selection-all",
	});
}

export default Component;
