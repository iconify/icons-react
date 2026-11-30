import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/awgp29ble.css';
import '../../css/t/tynygwbhs.css';
import '../../css/m/mqw6a1taw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGzsYuRfLW" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="awgp29ble"/></mask></defs><g mask="url(#SVGzsYuRfLW)"><path class="tynygwbhs"/></g><path class="mqw6a1taw"/></g>`,
		"fallback": "kubai-duotone:panel-right",
	});
}

export default Component;
