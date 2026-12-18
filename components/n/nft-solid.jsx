import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwcu9sb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="fwcu9sb1w"/>`,
		"fallback": "pikaicons:nft-solid",
	});
}

export default Component;
