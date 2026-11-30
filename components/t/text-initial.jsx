import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f5g8xez3i.css';
import '../../css/m/mdoto-bam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f5g8xez3i"/><path class="mdoto-bam"/></g>`,
		"fallback": "kubai-line:text-initial",
	});
}

export default Component;
