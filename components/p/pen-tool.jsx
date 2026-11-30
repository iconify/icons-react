import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/negw_kpaa.css';
import '../../css/k/kb-w_87ap.css';
import '../../css/w/w117-7bzd.css';
import '../../css/z/zac90xbpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="negw_kpaa"/><path class="kb-w_87ap"/><path class="w117-7bzd"/><path class="zac90xbpj"/></g>`,
		"fallback": "kubai-line:pen-tool",
	});
}

export default Component;
