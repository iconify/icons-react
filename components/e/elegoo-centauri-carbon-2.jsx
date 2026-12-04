import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ujp9rkloq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ujp9rkloq"/>`,
		"fallback": "cbi:elegoo-centauri-carbon-2",
	});
}

export default Component;
