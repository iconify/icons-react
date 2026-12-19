import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fqkrdvs0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fqkrdvs0s"/>`,
		"fallback": "qingicon:window-swap",
	});
}

export default Component;
