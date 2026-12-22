import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/unahm_x7z.css';
import '../../css/y/yuwz42bmt.css';
import '../../css/d/da68yfqgt.css';
import '../../css/g/gac3w1bnu.css';
import '../../css/q/qb3unibsp.css';
import '../../css/p/poizonl7b.css';
import '../../css/a/ak-4mfacd.css';
import '../../css/m/mngzpc0km.css';
import '../../css/v/v4p770b0x.css';
import '../../css/a/a1cuhec7s.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="unahm_x7z"/><path class="yuwz42bmt"/><path class="da68yfqgt"/><path class="gac3w1bnu"/><path class="qb3unibsp"/><path class="poizonl7b"/><path class="ak-4mfacd"/><path class="mngzpc0km"/><path class="v4p770b0x"/><path class="a1cuhec7s"/>`,
		"fallback": "devicon:crio-wordmark",
	});
}

export default Component;
