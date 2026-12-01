import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/t/ti4p-uk6o.css';
import '../../css/g/gdxa1ebon.css';
import '../../css/m/m5ryqu17t.css';
import '../../css/s/sb13qpbnz.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="ti4p-uk6o"/><path class="gdxa1ebon"/><circle class="m5ryqu17t"/><circle class="sb13qpbnz"/></g>`,
		"fallback": "circle-flags:es-as",
	});
}

export default Component;
