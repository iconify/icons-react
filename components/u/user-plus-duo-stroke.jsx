import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n4noo8bcv.css';
import '../../css/w/wa64k_bga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n4noo8bcv"/><path class="wa64k_bga"/>`,
		"fallback": "pikaicons:user-plus-duo-stroke",
	});
}

export default Component;
