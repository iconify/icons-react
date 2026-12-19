import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/m/mkt34odrg.css';
import '../../css/l/lo4rgt76b.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGHXcR7c8N"><use href="#SVGY2m6idYe"/></clipPath><clipPath id="SVGIYEp5b4h"><use href="#SVGGn9nId9E"/></clipPath><path id="SVGY2m6idYe" class="vz3t3ybuh"/><path id="SVGGn9nId9E" class="mkt34odrg"/></defs><g class="fmi-body"><use href="#SVGY2m6idYe" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGY2m6idYe"/><g clip-path="url(#SVGHXcR7c8N)"><use stroke="url(#SVGVEkIfdet)" href="#SVGY2m6idYe" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGGn9nId9E" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGGn9nId9E"/><g clip-path="url(#SVGIYEp5b4h)"><use stroke="url(#SVGVEkIfdet)" href="#SVGGn9nId9E" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:note-school-learning",
	});
}

export default Component;
