import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.icz7y0bdn {
  d: path("M15.3449 13.411C14.3272 13.1472 13.1942 13 12 13C7.5817 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C12.0396 22 12.079 22 12.1181 21.9999");
}

.s3apk7byz {
  d: path("M16 6C16 8.2091 14.2091 10 12 10C9.7909 10 8 8.2091 8 6C8 3.7909 9.7909 2 12 2C14.2091 2 16 3.7909 16 6Z");
}

.un5nhnb2f {
  d: path("M18.75 20.7544L19.9601 21.9707");
}

.y1u3lfbrd {
  d: path("M18.7501 20.7544C19.226 20.2769 19.5202 19.6181 19.5202 18.8907C19.5202 17.4328 18.3383 16.2507 16.8802 16.2507C15.4221 16.2507 14.2402 17.4328 14.2402 18.8907C14.2402 20.3488 15.4221 21.5307 16.8802 21.5307C17.6108 21.5307 18.2721 21.234 18.7501 20.7544Z");
}
</style><g class="hntgybcog"><path class="s3apk7byz"/><path class="icz7y0bdn"/><path class="un5nhnb2f"/><path class="y1u3lfbrd"/></g>`,
		"fallback": "solar:user-search-broken",
	});
}

export default Component;
