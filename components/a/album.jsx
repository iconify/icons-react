import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aird8bm4a.css';
import '../../css/u/ui578xbsq.css';
import '../../css/x/x4ochdi9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aird8bm4a"/><path class="ui578xbsq"/><path class="x4ochdi9u"/></g>`,
		"fallback": "kubai-line:album",
	});
}

export default Component;
