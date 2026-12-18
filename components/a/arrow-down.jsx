import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/njy3rccrx.css';
import '../../css/k/k0273seqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="njy3rccrx"/><path class="k0273seqs"/></g>`,
		"fallback": "biskit:arrow-down",
	});
}

export default Component;
