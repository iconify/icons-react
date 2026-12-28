import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/enu30absu.css';
import '../../css/u/unouh9bzd.css';
import '../../css/x/xd2g8wb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="enu30absu"/><path class="unouh9bzd"/><path class="xd2g8wb2g"/></g>`,
		"fallback": "vadivam:images",
	});
}

export default Component;
