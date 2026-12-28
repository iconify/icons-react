import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ez1x61b2a.css';
import '../../css/d/dos_yhbgg.css';
import '../../css/l/lh80opbhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="ez1x61b2a"/><circle class="dos_yhbgg"/><path class="lh80opbhp"/></g>`,
		"fallback": "meteor-icons:scissors",
	});
}

export default Component;
