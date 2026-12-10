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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.smi4ruzkp {
  d: path("M7.5 10V6.5C7.5 4.01472 9.51472 2 12 2C14.4853 2 16.5 4.01472 16.5 6.5V10");
}

.wkr72abzg {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M17 9C19.2091 9 21 10.7909 21 13L21 19C21 21.2091 19.2091 23 17 23L7 23C4.7909 23 3 21.2091 3 19L3 13C3 10.7909 4.7909 9 7 9ZM13.4142 16L14.7071 14.7071C15.0976 14.3166 15.0976 13.6834 14.7071 13.2929C14.3166 12.9024 13.6834 12.9024 13.2929 13.2929L12 14.5858L10.7071 13.2929C10.3166 12.9024 9.6834 12.9024 9.2929 13.2929C8.9024 13.6834 8.9024 14.3166 9.2929 14.7071L10.5858 16L9.2929 17.2929C8.9024 17.6834 8.9024 18.3166 9.2929 18.7071C9.6834 19.0976 10.3166 19.0976 10.7071 18.7071L12 17.4142L13.2929 18.7071C13.6834 19.0976 14.3166 19.0976 14.7071 18.7071C15.0976 18.3166 15.0976 17.6834 14.7071 17.2929Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="smi4ruzkp"/><path clip-rule="evenodd" class="wkr72abzg"/></g>`,
		"fallback": "keyline-icons:lock-x-fill",
	});
}

export default Component;
