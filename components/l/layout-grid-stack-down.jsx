import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x_81_mbse.css';
import '../../css/b/be22pchdm.css';
import '../../css/c/cwa3czx0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x_81_mbse"/><path class="be22pchdm"/><path class="cwa3czx0t"/>`,
		"fallback": "pikaicons:layout-grid-stack-down",
	});
}

export default Component;
