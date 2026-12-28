import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vc1f923gj.css';
import '../../css/o/osx40nbyh.css';
import '../../css/q/qw10e1bnv.css';
import '../../css/c/cdjrxib2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vc1f923gj"/><path class="osx40nbyh"/><path class="qw10e1bnv"/><path class="cdjrxib2u"/></g>`,
		"fallback": "kubai-line:apps",
	});
}

export default Component;
