import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/q/qc5umx67p.css';
import '../../css/i/i4b4m9jyq.css';
import '../../css/i/il73mlzwe.css';
import '../../css/o/ovn9vhrct.css';
import '../../css/b/bt0togues.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="qc5umx67p"/><path class="i4b4m9jyq"/><path class="il73mlzwe"/><path class="ovn9vhrct"/><path class="bt0togues"/></g>`,
		"fallback": "circle-flags:francophonie",
	});
}

export default Component;
