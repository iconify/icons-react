import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m708e7bau.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/l/lhpc97bpo.css';
import '../../css/a/aq7tgtbnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m708e7bau"/><path class="o-lrzi39s"/><path class="lhpc97bpo"/><path class="aq7tgtbnp"/></g>`,
		"fallback": "kubai-line:user-round-cog",
	});
}

export default Component;
