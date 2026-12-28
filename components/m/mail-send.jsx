import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hmowjpb3l.css';
import '../../css/r/rpfcslb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hmowjpb3l"/><path class="rpfcslb7r"/></g>`,
		"fallback": "vadivam:mail-send",
	});
}

export default Component;
