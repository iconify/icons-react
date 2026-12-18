import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9nfg8b3o.css';
import '../../css/e/eiv5-dcvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9nfg8b3o"/><path class="eiv5-dcvu"/>`,
		"fallback": "pikaicons:chevron-big-up-contrast",
	});
}

export default Component;
