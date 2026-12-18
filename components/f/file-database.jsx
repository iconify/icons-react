import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/a/aqpj_vbrh.css';
import '../../css/o/o13qgzbhs.css';
import '../../css/d/dh3npbc9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="aqpj_vbrh"/><path class="o13qgzbhs"/><path class="dh3npbc9y"/></g>`,
		"fallback": "kubai-line:file-database",
	});
}

export default Component;
