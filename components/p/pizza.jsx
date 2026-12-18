import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/i/i9ikgacwk.css';
import '../../css/b/bvztbsbff.css';
import '../../css/s/spq73x2tw.css';
import '../../css/j/j5gqmgbjw.css';
import '../../css/o/opkd7kbmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="i9ikgacwk"/><path class="bvztbsbff"/><path class="spq73x2tw"/><path class="j5gqmgbjw"/><path class="opkd7kbmx"/></g>`,
		"fallback": "biskit:pizza",
	});
}

export default Component;
