import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mev_6obpa.css';
import '../../css/j/j9nb1i8pd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mev_6obpa"/><path class="j9nb1i8pd"/></g>`,
		"fallback": "vadivam:square-arrow-up-left-enter",
	});
}

export default Component;
