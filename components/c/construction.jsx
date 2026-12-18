import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s6kwzzd5d.css';
import '../../css/l/lz2nadcwv.css';
import '../../css/v/vd2fl2huy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s6kwzzd5d"/><path class="lz2nadcwv"/><path class="vd2fl2huy"/></g>`,
		"fallback": "kubai-line:construction",
	});
}

export default Component;
