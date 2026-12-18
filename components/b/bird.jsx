import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ivennrvcw.css';
import '../../css/o/o7ig-sb-i.css';
import '../../css/q/qrzdv7bou.css';
import '../../css/b/biedwo0sk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ivennrvcw"/><path class="o7ig-sb-i"/><path class="qrzdv7bou"/><path class="biedwo0sk"/></g>`,
		"fallback": "kubai-line:bird",
	});
}

export default Component;
