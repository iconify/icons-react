import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nwrpj9b0i.css';
import '../../css/v/v4t3l6h1j.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nwrpj9b0i"/><path clip-rule="evenodd" class="v4t3l6h1j"/>`,
		"fallback": "qlementine-icons:ui-panel-left-expand-16",
	});
}

export default Component;
