import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1q4npdbe.css';
import '../../css/m/mdx0kigzv.css';
import '../../css/f/fhw31vw1p.css';
import '../../css/a/awdxadc2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p1q4npdbe"/><path class="mdx0kigzv"/><path class="fhw31vw1p"/><path class="awdxadc2k"/></g>`,
		"fallback": "biskit:sd-card",
	});
}

export default Component;
