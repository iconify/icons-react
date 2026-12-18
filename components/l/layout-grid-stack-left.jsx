import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p41odhq9a.css';
import '../../css/k/k9gaz4bdt.css';
import '../../css/m/mwk8omq_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p41odhq9a"/><path class="k9gaz4bdt"/><path class="mwk8omq_m"/>`,
		"fallback": "pikaicons:layout-grid-stack-left",
	});
}

export default Component;
