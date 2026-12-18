import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ua3n-wbfc.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/c/cffq2dbxd.css';
import '../../css/s/sahgdlb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ua3n-wbfc"/><path class="hw_sn9wmj"/><path class="cffq2dbxd"/><path class="sahgdlb9f"/></g>`,
		"fallback": "kubai-line:filing-cabinet",
	});
}

export default Component;
