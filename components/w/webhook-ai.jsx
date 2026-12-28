import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bu7dyrbgs.css';
import '../../css/a/a7ir9lbtu.css';
import '../../css/l/lugenubrx.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bu7dyrbgs"/><path class="a7ir9lbtu"/><path class="lugenubrx"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:webhook-ai",
	});
}

export default Component;
