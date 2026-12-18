import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bl72cuv9g.css';
import '../../css/g/g-gbq3bar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bl72cuv9g"/><path class="g-gbq3bar"/></g>`,
		"fallback": "kubai-line:sim-card",
	});
}

export default Component;
