import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezyq0ckgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezyq0ckgv"/>`,
		"fallback": "tabler:cell-signal-1-filled",
	});
}

export default Component;
