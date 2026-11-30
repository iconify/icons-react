import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kfoit7boz.css';
import '../../css/d/dd52g2-0t.css';
import '../../css/o/ov_5l3n9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kfoit7boz"/><path class="dd52g2-0t"/><path class="ov_5l3n9u"/></g>`,
		"fallback": "kubai-line:store",
	});
}

export default Component;
