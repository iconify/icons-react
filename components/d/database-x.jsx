import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wwq87mt7m.css';
import '../../css/y/ysb7fub1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wwq87mt7m"/><path class="ysb7fub1f"/></g>`,
		"fallback": "vadivam:database-x",
	});
}

export default Component;
