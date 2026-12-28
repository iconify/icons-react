import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n72-og_gj.css';
import '../../css/x/xwi30xbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n72-og_gj"/><path class="xwi30xbpz"/></g>`,
		"fallback": "vadivam:file-user",
	});
}

export default Component;
