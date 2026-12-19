import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rbdp4pbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rbdp4pbvr"/>`,
		"fallback": "tabler:barcode-bars",
	});
}

export default Component;
