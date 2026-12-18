import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gjywe6bpc.css';
import '../../css/v/vbe6mv74m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gjywe6bpc"/><path class="vbe6mv74m"/>`,
		"fallback": "pikaicons:layer-one-contrast",
	});
}

export default Component;
